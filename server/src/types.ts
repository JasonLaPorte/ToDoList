type Account = {
    account_id:string,
    username:string,
    password:string,
}
type Category ={
    category_id:string,
    list_id:string,
    title:string
}
type List = {
    list_id:string,
    account_id:string,
    title:string
}
type Task = {
    task_id:string,
    list_id:string,
    category_id:string,
    title:string,
    description:string,
    due_date?:string,
}
export type {
    Account,
    Category,
    List,
    Task
}