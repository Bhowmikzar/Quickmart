interface OrderData {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  items: string;
  totalAmount: number;
  paymentMethod: string;
  orderDate: string;
  paymentStatus: string;
}

class GoogleSheetsService {
  private spreadsheetId: string;
  private apiKey: string;

  constructor() {
    // You'll need to set these environment variables
    this.spreadsheetId = import.meta.env.VITE_GOOGLE_SHEET_ID || "";
    this.apiKey = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || "";
  }

  async logOrder(orderData: OrderData): Promise<boolean> {
    try {
      // If credentials are not set, skip logging (for development)
      if (!this.spreadsheetId || !this.apiKey) {
        console.log(
          "Google Sheets credentials not configured. Order data:",
          orderData
        );
        return true;
      }

      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/Orders!A:I:append?valueInputOption=RAW&key=${this.apiKey}`;

      const values = [
        [
          orderData.orderId,
          orderData.customerName,
          orderData.phone,
          orderData.address,
          orderData.items,
          `₹${orderData.totalAmount.toFixed(2)}`,
          orderData.paymentMethod,
          orderData.orderDate,
          orderData.paymentStatus,
        ],
      ];

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: values,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log("Order logged to Google Sheets successfully");
      return true;
    } catch (error) {
      console.error("Failed to log order to Google Sheets:", error);
      // Don't fail the order if logging fails
      return false;
    }
  }

  // Helper method to initialize the sheet with headers (call this once)
  async initializeSheet(): Promise<boolean> {
    try {
      if (!this.spreadsheetId || !this.apiKey) {
        console.log("Google Sheets credentials not configured");
        return false;
      }

      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/Orders!A1:I1?valueInputOption=RAW&key=${this.apiKey}`;

      const headers = [
        "Order ID",
        "Customer Name",
        "Phone",
        "Address",
        "Items",
        "Total Amount",
        "Payment Method",
        "Order Date",
        "Payment Status",
      ];

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: [headers],
        }),
      });

      return response.ok;
    } catch (error) {
      console.error("Failed to initialize Google Sheet:", error);
      return false;
    }
  }
}

export const googleSheetsService = new GoogleSheetsService();
