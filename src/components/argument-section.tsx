"use client";

import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Doc, Id } from "../../convex/_generated/dataModel";
import { useState } from "react";
import { useSessionId } from "@/hooks/use-session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ArgumentSectionProps {
  entry: Doc<"entries">;
}

export function ArgumentSection({ entry }: ArgumentSectionProps) {
  const addArgument = useMutation(api.mutations.addArgument);
  const sessionId = useSessionId();
  const [text, setText] = useState("");
  const [isClanker, setIsClanker] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await addArgument({
        entryId: entry._id,
        text: text.trim(),
        isClanker,
        sessionId,
      });
      setText("");
      toast.success("Argument added");
    } catch {
      toast.error("Failed to add argument");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Existing arguments */}
      {entry.arguments.length > 0 && (
        <div className="space-y-2">
          {entry.arguments.map((arg, i) => (
            <div
              key={i}
              className={cn(
                "text-sm px-3 py-2 rounded-md border",
                arg.isClanker
                  ? "border-orange-500/20 bg-orange-500/5 text-orange-200"
                  : "border-cyan-500/20 bg-cyan-500/5 text-cyan-200"
              )}
            >
              <span className="text-xs font-mono mr-2 opacity-60">
                {arg.isClanker ? "CLANKER" : "ANTI"}
              </span>
              &ldquo;{arg.text}&rdquo;
            </div>
          ))}
        </div>
      )}

      {/* Add argument form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1 flex gap-2">
          <button
            type="button"
            onClick={() => setIsClanker(true)}
            className={cn(
              "px-2 py-1 text-xs rounded-md border transition-colors",
              isClanker
                ? "bg-orange-500/20 border-orange-500/40 text-orange-300"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            CLANKER
          </button>
          <button
            type="button"
            onClick={() => setIsClanker(false)}
            className={cn(
              "px-2 py-1 text-xs rounded-md border transition-colors",
              !isClanker
                ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            ANTI
          </button>
        </div>
        <Input
          placeholder="One-line argument..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-[3]"
        />
        <Button type="submit" size="sm" disabled={submitting || !text.trim()}>
          Add
        </Button>
      </form>
    </div>
  );
}
