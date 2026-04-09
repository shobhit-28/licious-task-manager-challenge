import { createContext } from "react";
import type { TodoContextType } from "./contextType";

export const TodoContext = createContext<TodoContextType | null>(null);