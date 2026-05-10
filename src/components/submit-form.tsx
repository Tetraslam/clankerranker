"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { useSessionId } from "@/hooks/use-session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";

export function SubmitForm() {
  const submit = useMutation(api.mutations.submitEntry);
  const categories = useQuery(api.entries.getCategories, {});
  const sessionId = useSessionId();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    const finalCategory = category === "__custom" ? customCategory : category;
    if (!finalCategory.trim()) {
      toast.error("Category is required");
      return;
    }

    setSubmitting(true);
    try {
      await submit({
        name: name.trim(),
        category: finalCategory.trim(),
        description: description.trim() || undefined,
        sessionId,
      });
      toast.success(`"${name}" submitted to the index`);
      setName("");
      setCategory("");
      setCustomCategory("");
      setDescription("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to submit"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <h2 className="text-xl font-semibold">Submit to the Index</h2>
        <p className="text-sm text-muted-foreground">
          Add anything to be rated on the clanker scale. Cities. Restaurants.
          Movies. Concepts. People. Philosophies. Fonts.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="e.g. WeWork, Crossfit, The Polar Express"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v ?? "")}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories?.map((cat) => (
                  <SelectItem key={cat._id} value={cat.name}>
                    {cat.name}
                  </SelectItem>
                ))}
                <SelectItem value="__custom">+ New Category</SelectItem>
              </SelectContent>
            </Select>
            {category === "__custom" && (
              <Input
                placeholder="New category name"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
              />
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">
              One-line description{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="description"
              placeholder="A devastating one-liner about why this thing has (or lacks) clanker energy"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit to the Index"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
