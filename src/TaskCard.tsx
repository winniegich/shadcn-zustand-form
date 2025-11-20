import { Button } from "./components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card"

function TaskCard( {title, description, isCompleted} : {title: string, description: string, isCompleted: boolean} ) {
  return (
    <Card className="max-w-xs">
        <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardFooter className="flex space-between">
           {isCompleted && <Button>Mark as complete</Button>}
           {isCompleted && <Button>Mark as inComplete</Button>}
            <Button>Delete</Button>
        </CardFooter>
    </Card>
  )
}

export default TaskCard