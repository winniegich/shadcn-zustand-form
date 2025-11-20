import { Label } from "./components/ui/label"
import { Input } from "./components/ui/input"
import { Textarea } from "./components/ui/textarea"
import { Button } from "./components/ui/button"

function Form() {
  return (
    <div>
        <form  className="w-1/2 mx-auto flex flex-col gap-4 shadow p-5 rounded-md border" >
            <h2 className="uppercase text-2xl font-bold text-center">Add a task</h2>
            <div>
                <Label htmlFor="title">Task title</Label>
                <Input type="text" placeholder="task title" />
            </div>
            <div>
                <Label htmlFor="description">Task Description</Label>
                <Textarea placeholder="task description" id="description" />
            </div>
            <Button>Add Task</Button>
        </form>
    </div>
  )
}

export default Form