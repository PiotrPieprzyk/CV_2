import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import { initAnalytics, startClickTracking } from "./analytics";

createApp(App)
	.use(store)
	.use(router)
	.mount("#app");

initAnalytics();
startClickTracking();
