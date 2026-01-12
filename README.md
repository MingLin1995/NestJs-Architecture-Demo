# NestJS Architecture Demo

這是一個專門為了展示 **架構設計思維** 而建立的示範專案。
目標是用最少的業務邏輯（一個簡單的「建立訂單」功能），來演示在複雜的大型系統中，如何運用以下設計模式來保持系統的 **可維護性** 與 **擴充性**：

- **Clean Architecture (整潔架構)**
- **DDD (領域驅動設計)**
- **TDD / BDD (測試驅動開發 / 行為驅動開發)**
- **Event-Driven Architecture (事件驅動架構)**

---

## Step 1 - 專案結構初始化 (Clean Architecture Shell)

我們在這個階段建立了專案的骨幹。不同於 NestJS 預設的結構，我們依照 **Clean Architecture** 的原則將系統分為四層。

### 目錄結構說明

```txt
src/
 ├─ domain/           <-- [最核心] 企業邏輯層，最核心，無依賴
 ├─ application/      <-- [應用層] Use Cases (使用者案例，依賴 Domain)
 ├─ infrastructure/   <-- [實作層] 資料庫、外部 API 第三方服務
 └─ apps/             <-- [介面層] NestJS Controllers, Resolvers
```

### 為什麼這樣設計？

1.  **Domain Layer (domain/)**
    - 這裡放置所有的 **Entity** 與 **業務邏輯**。
    - **特點**：它 **不依賴** 任何東西（不依賴 NestJS，也不依賴資料庫）。
    - **好處**：確保核心邏輯是純粹的 TypeScript class，讓單元測試變得非常容易且快速。

2.  **Application Layer (application/)**
    - 這裡定義系統能做什麼（例如：`CreateOrderUseCase`）。
    - **特點**：它依賴 Domain，但 **不關心** 資料存去哪裡（DB 是 MySQL 還是 MongoDB）。
    - **好處**：將「業務流程」與「技術實作」切開。

3.  **Infrastructure Layer (infrastructure/)**
    - 這裡是 **技術細節** 的實作（例如：`TypeOrmRepository`, `S3Service`）。
    - **特點**：它依賴 Domain 定義的介面（Interface）。
    - **好處**：隨時可以被替換（例如測試時換成 `InMemoryRepository`，正式環境換成 `PostgresRepository`）。

4.  **Interface Layer (apps/)**
    - 這裡是 NestJS 的 **交付機制**。
    - **特點**：負責處理 HTTP 請求、驗證參數 (DTO)。
    - **好處**：Web 框架只是核心邏輯的一個「入口」，未來如果要加 GraphQL 或 gRPC，核心邏輯完全不用改。

---

## Step 2 - 領域驅動設計與 TDD (Domain Modeling & TDD)

在這一層，我們專注於 **企業邏輯 (Business Logic)**。
為了確保邏輯的正確性與穩定性，我們採用 **TDD (Test-Driven Development)** 流程。

### TDD 實作流程演示

我們將 git commit 拆分為兩步，來還原 TDD 過程：

#### 1. RED Phase: 定義需求（先寫測試）

我們先定義 `Order` 應該具備的行為，寫在 `order.entity.spec.ts`。

**執行測試：**

```bash
npm test src/domain/order/order.entity.spec.ts
```

**預期結果：**
測試報告會顯示 `FAIL`，因為我們尚未實作邏輯。這代表我們成功定義了「失敗的條件」（需求）。

#### 2. GREEN Phase: 實作邏輯

接著在 `order.entity.ts` 中加入驗證規則與狀態初始化的邏輯，讓測試通過。

**設計重點**：

- `Order` 不僅僅是資料結構，還包含行為（如 `validate`）。
- 不依賴任何 ORM (TypeORM) 標籤，保持純淨。

---

## Step 3 - 應用層與 BDD (Application Layer & BDD)

這一步建立 **Use Case**，負責協調 Domain Object 來完成使用者的需求。

### 關鍵設計

1.  **依賴反轉 (DIP)**：
    - Use Case 依賴 `IOrderRepository` (Interface)，而不是具體的 `TypeOrmRepository`。
    - 這讓可以在測試時輕鬆模擬資料庫。

2.  **DTO (Data Transfer Object)**：
    - `CreateOrderDto` 是 Input Port，定義了外界如何與系統溝通。
    - 它只包含 primitive types (number, string)，不包含任何邏輯。

3.  **BDD (行為驅動開發)**：
    - 我們的測試描述採用 `Given / When / Then` 風格。
    - 測試重點在於 **使用者情境**，而不是程式碼實作細節。

### TDD 狀態

目前 `CreateOrderUseCase` 尚未完成實作，因此執行測試時應為 **失敗 (Red Phase)**。

```bash
npm test src/application/order/create-order.usecase.spec.ts
```

#### GREEN Phase: 實作邏輯

在 `CreateOrderUseCase` 中實作了：

1. 建立 Domain Entity。
2. 呼叫 Repository 介面進行儲存。
3. 回傳 DTO 或基本型別。

現在執行測試應為 **通過**，代表 Use Case 邏輯正確且符合 BDD 描述。

---

## Step 4 - 實作層與依賴注入 (Infrastructure & DI)

這一步我們處理 **技術細節**。
我們實作了 `InMemoryOrderRepository`，並透過 NestJS 的 DI 系統將其注入。

### 關鍵設計

1.  **Repository 實作 (`in-memory-order.repository.ts`)**
    - 實作了 Domain Layer 定義的 `IOrderRepository` 介面。
    - 目前使用 `Map` 暫存資料 (In-Memory)，未來可以輕鬆換成 `TypeOrmRepository` (MySQL/Postgres) 而不影響 Use Case。

2.  **依賴注入配置 (`order.module.ts`)**
    - 使用 `useClass: InMemoryOrderRepository` 來提供實作。
    - 使用 hierarchy injection (或 factory) 來注入 Use Case。
    - **成果**：`CreateOrderUseCase` 執行時，會自動獲得 `InMemoryOrderRepository` 的實例。

```typescript
// order.module.ts 示意
{
  provide: 'IOrderRepository',
  useClass: InMemoryOrderRepository,
}
```

---

## Step 5 - 事件驅動整合 (Event-Driven Architecture)

這一步引入 **Domain Event**，讓 Use Case 在完成主要任務（存訂單）後，發出通知。

### 關鍵設計

1.  **Domain Event (`order-created.event.ts`)**
    - 代表「過去發生的事實」，包含必要的資料 (`orderId`, `amount`)。
    - 命名通常是用 **過去式** verb (Created, Updated)。

2.  **Dispatcher Interface (`event-dispatcher.interface.ts`)**
    - 定義發送事件的介面。
    - Use Case 只管 `dispatch`，不管對方是用 `EventEmitter`、`RabbitMQ` 還是 `console.log`。

3.  **Open/Closed Principle (開閉原則)**
    - 未來如果要在「訂單建立後」寄信，我們只要新增一個 Listener，完全不用修改 `CreateOrderUseCase` 的程式碼。

### TDD 狀態 (Red Phase)

注入了 `IEventDispatcher` 到 Use Case 並寫好了測試，但尚未呼叫 `dispatch` 方法，因此測試失敗。

```bash
npm test src/application/order/create-order.usecase.spec.ts
```

#### GREEN Phase: 實作邏輯

在 `CreateOrderUseCase` 中補上了 dispatch 邏輯：

1. 儲存訂單 (Persistence)。
2. **發送 `OrderCreatedEvent`** (Domain Event)。
3. 完成回傳。

執行測試應為 **通過**，證明系統不僅能存資料，還能同時發出事件，且 **與外部系統解耦**。

---

## Step 6 - 介面層 (Interface Layer)

這是最後一層，建立 **Controller** 來處理 HTTP 請求。

### 關鍵設計

1.  **Interface Adapter (`order.controller.ts`)**
    - 它的唯一職責是：**接收 HTTP 請求 -> 轉成 DTO -> 呼叫 Use Case -> 回傳 Response**。
    - **完全不包含業務邏輯**。

2.  **整合測試**
    - 啟動伺服器後，我們可以直接打 API 來驗證整個流程。

```typescript
  @Post()
  async createOrder(@Body() dto: CreateOrderDto) {
    // 委派給 Use Case
    const orderId = await this.createOrderUseCase.execute(dto);
    return { id: orderId };
  }
```

---

## 如何執行與驗證 (Running & Verification)

### 1. 啟動應用程式

```bash
npm run start
```

### 2. 測試 API (使用 cURL)

開啟終端機，發送一個 POST 請求來建立訂單：

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"amount": 500}'
```

**預期回傳：**

```json
{
  "message": "Order created successfully",
  "id": "order-xxxx"
}
```

同時，應該會在終端機看到 **Infrastructure** 層的 Log：

```text
[InMemoryDB] Order saved: order-xxxx, Amount: 500
[EventDispatcher] Dispatching OrderCreatedEvent: {"orderId":"order-xxxx","amount":500}
```

這證明了 **Controller -> UseCase -> Repository (儲存) -> Dispatcher (事件)** 的完整流程都運作正常！

### 3. 測試查詢 (Read)

查詢所有訂單：

```bash
curl http://localhost:3000/orders
```

查詢單筆訂單 (替換 `<order-id>` 為剛剛建立的 ID)：

```bash
curl http://localhost:3000/orders/<order-id>
```

### 4. 測試修改狀態 (Update)

將訂單標記為已付款 (PAID)：

```bash
curl -X PATCH http://localhost:3000/orders/<order-id>/status
```

**嘗試再次執行上面的指令**：應該會收到錯誤訊息，因為 **Domain Entity** 禁止將已經 PAID 的訂單再次付款。這就是 DDD 的設計價值。

### 5. 測試刪除 (Delete)

刪除訂單：

```bash
curl -X DELETE http://localhost:3000/orders/<order-id>
```

確認已刪除 (應回傳 Order not found)：

```bash
curl http://localhost:3000/orders/<order-id>
```

### 6. 執行單元測試

若要驗證所有 TDD/BDD 的測試案例：

```bash
npm test
```
