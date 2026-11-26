import { mount } from "svelte";
import App from "./App.svelte";
import "lesx-ui/styles";

mount(App, { target: document.querySelector("#app")! });
