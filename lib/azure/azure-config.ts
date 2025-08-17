import { ApplicationInsights } from "@microsoft/applicationinsights-web"
import { ReactPlugin } from "@microsoft/applicationinsights-react-js"

// Azure Application Insights Configuration
export const reactPlugin = new ReactPlugin()

export const appInsights = new ApplicationInsights({
  config: {
    connectionString: process.env.NEXT_PUBLIC_AZURE_CONNECTION_STRING || "InstrumentationKey=your-key-here",
    extensions: [reactPlugin],
    extensionConfig: {
      [reactPlugin.identifier]: { history: null },
    },
    enableAutoRouteTracking: true,
    enableCorsCorrelation: true,
    enableRequestHeaderTracking: true,
    enableResponseHeaderTracking: true,
    enableAjaxErrorStatusText: true,
    enableAjaxPerfTracking: true,
    maxAjaxCallsPerView: 20,
    disableAjaxTracking: false,
    disableFetchTracking: false,
    enableUnhandledPromiseRejectionTracking: true,
  },
})

// Initialize Application Insights
if (typeof window !== "undefined") {
  appInsights.loadAppInsights()
}

// Azure Functions API endpoints
export const AZURE_FUNCTIONS_BASE_URL =
  process.env.NEXT_PUBLIC_AZURE_FUNCTIONS_URL || "https://your-function-app.azurewebsites.net"

export const AZURE_ENDPOINTS = {
  TRACK_PRODUCT_CLICK: `${AZURE_FUNCTIONS_BASE_URL}/api/track-product-click`,
  GET_PRODUCT_ANALYTICS: `${AZURE_FUNCTIONS_BASE_URL}/api/get-product-analytics`,
  GET_DEMAND_INSIGHTS: `${AZURE_FUNCTIONS_BASE_URL}/api/get-demand-insights`,
  TRACK_USER_BEHAVIOR: `${AZURE_FUNCTIONS_BASE_URL}/api/track-user-behavior`,
}
