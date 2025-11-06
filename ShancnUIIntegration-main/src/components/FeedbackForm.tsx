import { useState, type ChangeEvent, type FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

interface Feedback {
  name: string;
  email: string;
  feedback: string;
}

export default function FeedbackForm() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [formData, setFormData] = useState<Feedback>({ name: "", email: "", feedback: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.feedback) return;
    setFeedbacks([...feedbacks, formData]);
    setFormData({ name: "", email: "", feedback: "" });
  };

  return (
    <Card className="max-w-md mx-auto mt-8 p-4">
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input placeholder="Name" name="name" value={formData.name} onChange={handleChange} />
          <Input placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
          <Textarea placeholder="Your Feedback" name="feedback" value={formData.feedback} onChange={handleChange} />
          <Button type="submit">Submit</Button>
        </form>

        <div className="mt-6">
          {feedbacks.map((fb, index) => (
            <Card key={index} className="mb-2 p-2">
              <p><strong>Name:</strong> {fb.name}</p>
              <p><strong>Email:</strong> {fb.email}</p>
              <p><strong>Feedback:</strong> {fb.feedback}</p>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
