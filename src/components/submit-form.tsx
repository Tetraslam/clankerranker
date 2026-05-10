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
import { Card, CardContent } from "@/components/ui/card";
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
      toast.error("What are we indexing?");
      return;
    }
    const finalCategory = category === "__custom" ? customCategory : category;
    if (!finalCategory.trim()) {
      toast.error("Everything needs a category. Even categories.");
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
      toast.success(`"${name}" has been submitted to the index.`, {
        description: "Starting ELO: 1500. Its fate is now in the hands of the tribunal.",
      });
      setName("");
      setCategory("");
      setCustomCategory("");
      setDescription("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "The index rejected your submission."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="max-w-lg mx-auto">
      <CardContent className="p-6 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">
            Submit to the Index
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Anything can be rated. Cities. Restaurants. Fonts. Philosophies.
            Corporate retreats. The concept of &ldquo;synergy.&rdquo; If it
            exists, it has a clanker quotient waiting to be discovered.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
              Subject
            </Label>
            <Input
              id="name"
              placeholder="e.g. WeWork, Crossfit, The Polar Express, Helvetica"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="category" className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
              Category
            </Label>
            <Select value={category} onValueChange={(v) => setCategory(v ?? "")}>
              <SelectTrigger>
                <SelectValue placeholder="Classification" />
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
                className="mt-1.5"
              />
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description" className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
              One-liner{" "}
              <span className="text-muted-foreground/50 normal-case tracking-normal">(optional but encouraged)</span>
            </Label>
            <Textarea
              id="description"
              placeholder="A devastating one-line summary. Think definition, not defense."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="text-sm"
            />
          </div>

          <Button
            type="submit"
            className="w-full font-mono text-xs tracking-wide"
            disabled={submitting}
          >
            {submitting ? "INDEXING..." : "SUBMIT TO THE INDEX"}
          </Button>

          <p className="text-[10px] text-muted-foreground/50 text-center">
            All entries start at ELO 1500. The tribunal decides the rest.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
