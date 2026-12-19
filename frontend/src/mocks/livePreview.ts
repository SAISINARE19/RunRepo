export const sampleLivePreview = {
  title: "Acme Financial Dashboard",
  route: "/dashboard",
  metrics: [
    { label: "Collected", value: "$14,280.00" },
    { label: "Pending", value: "$2,140.00" },
    { label: "Invoices", value: "38" },
    { label: "Customers", value: "12" },
  ],
  log: {
    timestamp: "00:16:42.104",
    method: "GET",
    status: "200",
    duration: "19ms",
    details: "compile: 4ms, render: 15ms",
  },
} as const;
