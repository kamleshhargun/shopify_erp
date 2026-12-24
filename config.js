/**
 * KONE SOFT TECH — GLOBAL ERP CONFIGURATION
 * Update GAS_API_URL only in this file when deploying a new Apps Script URL.
 */
window.KST_CONFIG = {
  APP_NAME: "Kone Soft Tech ERP",
  GAS_API_URL: "https://script.google.com/macros/s/AKfycbysaBBL7O8U30WbqvYpHbr3q6KIZqJoYTvqxZjyA7NWiLAkKOI5x-K-AHQEbKKrNUFWQw/exec",

  // Storage Keys
  SESSION_KEY: "kst_client_session",
  CACHE_KEY: "kst_workspace_cache_v2",
  SETTINGS_KEY: "kst_local_settings_v1",
  PAGE_SIZE_KEY: "kst_preferred_page_size",

  // Cache TTL (milliseconds) — 15 mins to minimize GAS UrlFetchApp quota usage
  CACHE_TTL_MS: 15 * 60 * 1000,
  API_TIMEOUT_MS: 35000,

  // Support Contact (update if needed)
  SUPPORT_WHATSAPP: "919602332666",
  SUPPORT_EMAIL: "kamleshhargun@gmail.com",

  // Default Business Preferences (editable in settings.html)
  DEFAULTS: {
    home_state: "Rajasthan",
    forward_ship_cost: 65,
    rto_rev_ship_cost: 65,
    page_size: 50
  },

  PAGE_SIZE_OPTIONS: [25, 50, 100, 250, 500],

  // Fixed Dark Left Sidebar Menu (identical on every page; never hides/jumps)
  NAV_GROUPS: [
    {
      label: "OPERATIONS",
      items: [
        { id: "dashboard", label: "Orders & Dispatch", href: "dashboard.html", icon: "orders" },
        { id: "customers", label: "Customers", href: "customers.html", icon: "customers" }
      ]
    },
    {
      label: "INVENTORY",
      items: [
        { id: "catalog", label: "Catalog & BOM", href: "catalog.html", icon: "catalog" },
        { id: "fabrics", label: "Fabric Stock", href: "fabrics.html", icon: "fabrics" },
        { id: "shelves", label: "Shelves (Ready)", href: "shelves.html", icon: "shelves" }
      ]
    },
    {
      label: "ANALYTICS & FINANCE",
      items: [
        { id: "sources", label: "Marketing & Sources", href: "sources.html", icon: "sources" },
        { id: "accounts", label: "Accounts & GST", href: "accounts.html", icon: "accounts" }
      ]
    },
    {
      label: "SYSTEM",
      items: [
        { id: "settings", label: "Settings & Webhook", href: "settings.html", icon: "settings" },
        { id: "log", label: "Activity Log", href: "log.html", icon: "log" },
        { id: "help", label: "Help & Guide", href: "help.html", icon: "help" }
      ]
    }
  ]
};
