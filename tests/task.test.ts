import { assertEquals } from "https://deno.land/std@0.220.0/assert/mod.ts";
import { Task } from "../src/Task.ts";

Deno.test("ToString correct", () => { const task = new Task(1, "titre", "text", true); assertEquals(task.toString(), "1. titre :\n(✅ Terminée) text"); });
Deno.test("DoneToString correct", () => { const task = new Task(2, "titre", "text", false); assertEquals(task.doneToString(), "(❌ À faire)"); });