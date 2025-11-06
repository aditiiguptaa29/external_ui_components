import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";

interface Todo {
  task: string;
  completed: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState<string>("");

  const addTodo = () => {
    if (!task.trim()) return;
    setTodos([...todos, { task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (index: number) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTodo = (index: number) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <Card className="max-w-md mx-auto mt-8 p-4">
      <CardHeader>
        <CardTitle>Todo List</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Add Todo"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <Button onClick={addTodo}>Add</Button>
        </div>

        <div className="flex flex-col gap-2">
          {todos.map((todo, index) => (
            <Card
              key={index}
              className="p-2 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => toggleComplete(index)}
                />
                <span className={todo.completed ? "line-through text-gray-500" : ""}>
                  {todo.task}
                </span>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => deleteTodo(index)}
              >
                Delete
              </Button>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
