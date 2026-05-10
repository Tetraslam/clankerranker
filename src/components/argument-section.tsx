"use client";

import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Doc } from "../../convex/_generated/dataModel";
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
      toast.success("Argument entered into the record.");
    } catch {
      toast.error("Failed to submit argument.");
    } finally {
      setSubmitting(false);
    }
  };

  const clankerArgs = entry.arguments.filter((a) => a.isClanker);
  const antiArgs = entry.arguments.filter((a) => !a.isClanker);

  return (
    <div className="space-y-5">
      {/* Arguments display — split view */}
      {entry.arguments.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pro-clanker */}
          <div className="space-y-2">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-orange-400/60">
              Evidence For ({clankerArgs.length})
            </p>
            <div className="space-y-1.5">
              {clankerArgs.map((arg, i) => (
                <div
                  key={i}
                  className="text-xs px-2.5 py-1.5 rounded border border-orange-200 bg-orange-50 text-orange-800"
                >
                  <span className="font-mono text-orange-500 text-[10px] mr-1.5">+</span>
                  {arg.text}
                </div>
              ))}
            </div>
          </div>
          {/* Anti-clanker */}
          <div className="space-y-2">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-cyan-400/60">
              Evidence Against ({antiArgs.length})
            </p>
            <div className="space-y-1.5">
              {antiArgs.map((arg, i) => (
                <div
                  key={i}
                  className="text-xs px-2.5 py-1.5 rounded border border-teal-200 bg-teal-50 text-teal-800"
                >
                  <span className="font-mono text-teal-500 text-[10px] mr-1.5">−</span>
                  {arg.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {entry.arguments.length === 0 && (
        <p className="text-xs text-muted-foreground/50 italic text-center py-4">
          No arguments on record. Be the first to make a case.
        </p>
      )}

      {/* Submit argument */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setIsClanker(true)}
            className={cn(
              "px-2.5 py-1.5 font-mono text-[10px] tracking-wider rounded border transition-all",
              isClanker
                ? "bg-orange-100 border-orange-300 text-orange-700"
                : "border-border text-muted-foreground hover:text-foreground hover:border-border"
            )}
          >
            CLANKER
          </button>
          <button
            type="button"
            onClick={() => setIsClanker(false)}
            className={cn(
              "px-2.5 py-1.5 font-mono text-[10px] tracking-wider rounded border transition-all",
              !isClanker
                ? "bg-teal-100 border-teal-300 text-teal-700"
                : "border-border text-muted-foreground hover:text-foreground hover:border-border"
            )}
          >
            ANTI
          </button>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="One-line argument. Make it count."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 text-sm"
          />
          <Button
            type="submit"
            size="sm"
            variant="outline"
            className="font-mono text-[10px] tracking-wide"
            disabled={submitting || !text.trim()}
          >
            SUBMIT
          </Button>
        </div>
      </form>
    </div>
  );
}
