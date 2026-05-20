import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalStorage } from '../../utils/localStorage';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo.service';


export class Task {
  id: number = 0;
  description: string = "";
  isCompleted: boolean = false
}


@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.scss'
})
export class TodoComponent implements OnInit {
  task: string = "";
  tasks: Task[] = [];
  buttonText = "Add Task";
  isFromEdit = false;
  taskId: number = 0;
  storage = new LocalStorage();
  filterTask: string = "";
  filteredTasks: Task[] = [];

  constructor(private todoService: TodoService) { { } }

  ngOnInit(): void {
    this.getTasks();
  }

  getTasks() {
    this.todoService.getAllTodoTask().subscribe((tasks) => {
      this.filteredTasks = this.tasks = tasks;
    });
  }

  addTask(editId?: number) {
    if (this.task === "") {
      alert("please fill task")
      return;
    }


    if (editId) {
      let payload = this.tasks.find(t => t.id === editId)
      payload!.description = this.task;
      this.todoService.updateTasks(payload!).subscribe((task) => {
        if (task.isSuccess) {
          this.buttonText = "Add Task"
          this.isFromEdit = false;
          alert(task.message)
        }
      })
    } else {
      let payload = new Task();
      payload.description = this.task;
      this.todoService.addTasks(payload).subscribe((task) => {
        if (task.isSuccess) {
          this.getTasks();
          alert(task.message)
        }
      })

    }

    this.task = "";
  }

  editTask(id: number) {
    this.todoService.getSingleTodoTask(id).subscribe((task) => {

      if (task.isSuccess) {
        let editedTask = task;
        this.taskId = editedTask.data.id;
        this.task = editedTask.data.description;
        this.buttonText = "Update Task";
        this.isFromEdit = true
      }
    });
  }

  updateTask() {
    console.log(this.taskId)
    this.addTask(this.taskId)
  }

  deleteTask(taskId: number) {
    this.todoService.deleteTodoTask(taskId).subscribe((task) => {
      if (task.isSuccess) {
        this.getTasks();
        alert(task.message)
      }
    })
  }

  markCompleted(taskId: number, isCompleted: boolean) {
    this.todoService.updateStatus(taskId, isCompleted).subscribe((task => {
      if (task.isSuccess) {
        this.getTasks();
      }
    }))
    this.storage.setItem("tasks", this.tasks)
  }


  filterTasks() {
    if (this.filterTask != "") {
      this.filteredTasks = this.tasks.filter(t => {
        return this.filterTask.includes(t.description) || this.filterTask.includes(String(t.id))
      })
    } else {
      this.getTasks();
    }
  }

  filterSelected(event: any) {
    console.log(event);

    this.filteredTasks = this.tasks.filter((t) => {
      if (event.target.value === "completed") {
        return t.isCompleted;
      }
      console.log("false")
      return true;


    })
  }


}
