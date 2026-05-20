import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../components/todo/todo.component';
import { ResponseModel } from '../models/response.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  baseURL: string = "https://localhost:7022/api"

  constructor(private http: HttpClient) { }

  getAllTodoTask(): Observable<Task[]> {
    return this.http.get<Task[]>(this.baseURL + "/tasks");
  }

  addTasks(task: Task): Observable<ResponseModel<Task>> {
    return this.http.post<ResponseModel<Task>>(this.baseURL + "/tasks", task);
  }

  getSingleTodoTask(taskId: number): Observable<ResponseModel<Task>> {
    return this.http.get<ResponseModel<Task>>(this.baseURL + "/tasks/" + taskId);
  }

  deleteTodoTask(taskId: number): Observable<ResponseModel<Task>> {
    return this.http.delete<ResponseModel<Task>>(this.baseURL + "/tasks/" + taskId);
  }

  updateTasks(task: Task): Observable<ResponseModel<Task>> {
    return this.http.put<ResponseModel<Task>>(this.baseURL + "/tasks", task);
  }

  updateStatus(taskId: number, isCompleted: boolean): Observable<ResponseModel<Task>> {
    return this.http.patch<ResponseModel<Task>>(this.baseURL + "/tasks/" + taskId, { isCompleted });
  }
}
