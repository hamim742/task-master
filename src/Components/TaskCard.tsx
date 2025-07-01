import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import type { ITask } from '@/redux/type';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { UpdateTaskModal } from './UpdateTaskModal';
import { format } from 'date-fns';
import {
  useDeleteTaskMutation,
  useGetSingleUserQuery,
  useUpdateCompletedTaskMutation,
} from '@/redux/features/baseApi/baseApi';
import toast from 'react-hot-toast';
interface IProps {
  task: ITask;
}
const TaskCard = ({ task }: IProps) => {
  const [deleteTask, { isError }] = useDeleteTaskMutation();
  const [updateCompletedTask] = useUpdateCompletedTaskMutation();
  const handelTaskCompleted = async (task: ITask) => {
    console.log(task);
    // dispatch(completedTask(id));
    const updateTask = { ...task, isCompleted: !task.isCompleted };
    const res = await updateCompletedTask(updateTask);
    console.log(res);
  };
  const handelDeleteBtn = async (id: string) => {
    console.log(id);
    const res = await deleteTask(id);
    console.log(res);
    if (!isError) {
      toast.success('Task deleted successfully');
    } else if (isError) {
      toast.error('Something went wrong');
    }
  };

  const dueDate = new Date(task.dueDate);
  const date = format(dueDate, 'EEE, dd MMM yyyy');
  // const users=useAppSelector(selectAllUsers)
  // const assignTo = useGetAllUsersQuery(undefined).data?.find(
  //   (user) => user._id === task.assignTo._id
  // );
  // const assignTo = useGetAllUsersQuery(undefined).data?.find(
  //   (user: { _id: string }) => user?._id === task?.assignTo?._id
  // );
  console.log(task);
  const { data } = useGetSingleUserQuery(task?.assignTo);
  console.log(data);
  return (
    <div className=' mx-auto w-4xl  border p-5 '>
      <div className='flex justify-between items-cente '>
        <div className='flex items-center gap-2'>
          <div
            className={cn('size-3 rounded-full', {
              'bg-green-500': task.priority === 'high',
              'bg-yellow-500': task.priority === 'medium',
              'bg-red-500': task.priority === 'low',
            })}
          ></div>
          <div>
            <h3
              className={cn('font-semibold text-lg', {
                'line-through': task.isCompleted,
              })}
            >
              {task.title}
            </h3>
          </div>
        </div>
        <div className='flex gap-8 items-center'>
          <UpdateTaskModal task={task} />
          <RiDeleteBin6Line
            onClick={() => handelDeleteBtn(task._id)}
            className='text-red-500 text-xl'
          />
          <Checkbox
            disabled={task?.isCompleted}
            checked={task?.isCompleted}
            onClick={() => handelTaskCompleted(task)}
            className='text-xl'
          />
        </div>
      </div>
      <div className='flex justify-between items-center mt-3'>
        <p className='pl-4'>
          Assign To - {task.assignTo ? data?.name : 'No one'}
        </p>
        <p className='pl-4'>Due Date: {date}</p>
      </div>
      <p className='pl-4 pb-4 mt-4'>{task.description}</p>
    </div>
  );
};

export default TaskCard;
