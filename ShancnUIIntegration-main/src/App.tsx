import React from "react";
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="p-4">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoList />
    </div>
  );
}
