import { type StateCreator } from "zustand"

interface Task {
    title: string;
    description: string;
    isCompleted: boolean;
}

interface TaskStoreType {
    tasks: Task[];
}

const taskStore: StateCreator<TaskStoreType> = (set) => {
    return {
        tasks: []
    }
}