<template>
  <div class="max-w-2xl mx-auto p-6 bg-gray-50 min-h-screen">
    <!-- Header -->
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-2">Todo List</h1>
      <p class="text-gray-600">Quản lý công việc hàng ngày</p>
    </div>

    <!-- Add Todo Form -->
    <div class="bg-white rounded-lg shadow-md p-6 mb-6">
      <div class="flex gap-3">
        <input
          type="text"
          placeholder="Thêm công việc mới..."
          v-model="newTodo"
          @keyup.enter="handleCreateNewTodo"
          class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
        />
        <button
          @click="handleCreateNewTodo"
          class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            ></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Todo Stats -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="bg-white rounded-lg p-4 text-center shadow-sm">
        <div class="text-2xl font-bold text-blue-600">{{ totalTodos }}</div>
        <div class="text-sm text-gray-600">Tổng cộng</div>
      </div>
      <div class="bg-white rounded-lg p-4 text-center shadow-sm">
        <div class="text-2xl font-bold text-green-600">
          {{ completedTodos }}
        </div>
        <div class="text-sm text-gray-600">Hoàn thành</div>
      </div>
    </div>

    <!-- Todo List -->
    <div class="space-y-3">
      <div
        v-for="todo in todos"
        :key="todo.id"
        class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md"
        :class="todo.status ? 'opacity-75' : ''"
        @contextmenu.prevent="showContextMenu($event, todo)"
      >
        <div class="p-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3 flex-1">
              <!-- Checkbox -->
              <button
                @click="handleDoneTodo(todo.id)"
                class="w-5 h-5 rounded border-2 flex items-center justify-center transition-colors"
                :class="
                  todo.status
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 hover:border-green-400'
                "
              >
                <svg
                  v-if="todo.status"
                  class="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </button>

              <!-- Todo Content -->
              <div class="flex-1">
                <div
                  class="text-lg transition-all"
                  :class="
                    todo.status ? 'line-through text-gray-500' : 'text-gray-800'
                  "
                >
                  {{ todo.text }}
                </div>
                <div class="text-sm text-gray-500 mt-1">
                  <span class="inline-flex items-center gap-1">
                    <svg
                      class="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                    {{ todo.create_at }}
                  </span>
                  <span
                    v-if="todo.status"
                    class="ml-3 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
                  >
                    Hoàn thành
                  </span>
                </div>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-2">
              <button
                @click="handleDeleteTodo(todo.id)"
                class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Xóa"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="todos.length === 0" class="text-center py-12">
        <svg
          class="w-16 h-16 text-gray-300 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          ></path>
        </svg>
        <p class="text-gray-500 text-lg">Chưa có công việc nào</p>
        <p class="text-gray-400 text-sm">Thêm công việc đầu tiên của bạn!</p>
      </div>
    </div>

    <!-- Context Menu  -->
    <div
      v-if="contextMenu.visible"
      class="context-menu fixed z-50 bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-48"
      :style="position"
      @click.stop
    >
      <div
        class="px-3 py-2 text-sm font-semibold text-gray-700 border-b border-gray-200"
      >
        Actions cho: {{ contextMenuTodo?.text || 'Todo' }}
      </div>

      <button
        @click="handleDoneTodo(contextMenu.todoId); hideContextMenu()"
        class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 13l4 4L19 7"
          ></path>
        </svg>
        {{
          contextMenuTodo?.status
            ? "Đánh dấu chưa xong"
            : "Đánh dấu hoàn thành"
        }}
      </button>

      <button
        @click="handleDeleteTodo(contextMenu.todoId); hideContextMenu()"
        class="w-full text-left px-3 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors flex items-center gap-2 text-red-600"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          ></path>
        </svg>
        Xóa task
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "todoList",
  data() {
    return {
      newTodo: "",
      todos: [],
      contextMenu: {
        visible: false,
        x: 0,
        y: 0,
        todoId: null,
      },
    };
  },
  computed: {
    totalTodos() {
      return this.todos.length;
    },
    completedTodos() {
      return this.todos.filter((todo) => todo.status).length;
    },
    pendingTodos() {
      return this.todos.filter((todo) => !todo.status).length;
    },
    position() {
      return {
        top: this.contextMenu.y + "px",
        left: this.contextMenu.x + "px",
      };
    },
    contextMenuTodo() {
      return this.todos.find(todo => todo.id === this.contextMenu.todoId) || null;
    },
  },
  methods: {
    handleCreateNewTodo() {
      if (this.newTodo.trim() === "") return;
      const date = new Date().toLocaleString("vi-VN");
      const hour = date.split(" ")[0]; // Lấy phần giờ thay vì ngày
      this.todos.push({
        id: Date.now(), // Dùng timestamp để tránh duplicate ID
        text: this.newTodo,
        status: false,
        create_at: hour,
      });
      this.newTodo = "";
    },
    handleDeleteTodo(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id);
    },
    handleDoneTodo(id) {
      const todo = this.todos.find((todo) => todo.id === id);
      if (todo) {
        todo.status = !todo.status; // Toggle thay vì chỉ set true
      }
    },

    showContextMenu(e, todo) {
      this.contextMenu.visible = true;
      this.contextMenu.todoId = todo.id;
      this.contextMenu.x = e.clientX;
      this.contextMenu.y = e.clientY;
    },

    hideContextMenu() {
      this.contextMenu.visible = false;
      this.contextMenu.todoId = null;
    },

  },
};
</script>