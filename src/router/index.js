import CounterComponent from "@/components/CounterComponent.vue";
import Vue from "vue";
import NotFound from "@/components/NotFound.vue";
import VueRouter from "vue-router";
import HellowordApp from "@/components/HellowordApp.vue";
import TodoList from "@/components/todoList.vue";
Vue.use(VueRouter)
export default new VueRouter({
    mode: 'history',
    routes: [
        { path: "/counter", name: "counter", component: CounterComponent },
        { path: "/", component : HellowordApp },
        { path : "*", component :NotFound },
        {path : "/todo",component :TodoList }
    ]   
})