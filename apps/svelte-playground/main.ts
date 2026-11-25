import { mount } from "svelte";
import App from "./App.svelte";
import "lesx/styles";

mount(App, { target: document.querySelector("#app")! });
