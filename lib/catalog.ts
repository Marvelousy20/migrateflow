export const systemCategories = [
  { value: "spreadsheet", label: "Spreadsheets and file exports" },
  { value: "crm", label: "CRM" },
  { value: "commerce", label: "E-commerce" },
  { value: "accounting", label: "Accounting" },
  { value: "erp", label: "ERP and inventory" },
  { value: "database", label: "Legacy database" },
  { value: "other", label: "Other business system" },
] as const;

export const recordTypes = [
  { value: "customers", label: "Customers" },
  { value: "products", label: "Products" },
  { value: "orders", label: "Orders" },
  { value: "invoices", label: "Invoices" },
  { value: "inventory", label: "Inventory" },
  { value: "suppliers", label: "Suppliers" },
  { value: "relationships", label: "Relationships" },
] as const;

export const volumeBands = [
  { value: "under-1k", label: "Under 1,000 records" },
  { value: "1k-10k", label: "1,000–10,000 records" },
  { value: "10k-100k", label: "10,000–100,000 records" },
  { value: "over-100k", label: "More than 100,000 records" },
  { value: "unknown", label: "Not yet estimated" },
] as const;

export const exampleRoutes = [
  { source: "QuickBooks", destination: "Xero", category: "Accounting" },
  { source: "Salesforce", destination: "HubSpot", category: "CRM" },
  { source: "WooCommerce", destination: "Shopify", category: "E-commerce" },
  { source: "Odoo", destination: "SAP", category: "ERP" },
] as const;

export const targetTemplates = {
  crm: {
    label: "CRM customer template",
    fields: [
      { name: "first_name", required: false },
      { name: "last_name", required: false },
      { name: "email", required: true },
      { name: "phone", required: false },
      { name: "company", required: false },
      { name: "country", required: false },
    ],
  },
  catalogue: {
    label: "Product catalogue template",
    fields: [
      { name: "sku", required: true },
      { name: "name", required: true },
      { name: "description", required: false },
      { name: "price", required: false },
      { name: "currency", required: false },
      { name: "inventory_qty", required: false },
    ],
  },
  invoices: {
    label: "Invoice template",
    fields: [
      { name: "invoice_number", required: true },
      { name: "customer_ref", required: true },
      { name: "issue_date", required: false },
      { name: "due_date", required: false },
      { name: "currency", required: false },
      { name: "total", required: false },
    ],
  },
} as const;

export type TargetTemplateId = keyof typeof targetTemplates;
