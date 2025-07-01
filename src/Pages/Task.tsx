import { AddToTaskModal } from '@/Components/AddToTaskModal';
import TaskCard from '@/Components/TaskCard';
// import TaskCard from '@/Components/TaskCard';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTasksQuery } from '@/redux/features/baseApi/baseApi';
import type { ITask } from '@/redux/type';
import { useState } from 'react';
import { AiOutlineLoading } from 'react-icons/ai';

const Task = () => {
  const [filter, setFilter] = useState({});
  const { data, isLoading } = useGetTasksQuery(filter,{
    refetchOnMountOrArgChange: true
  });
  console.log(data);
  // const dispatch = useAppDispatch();
  // console.log(tasks);
  if (isLoading) {
    return (
      <div className='flex justify-center items-center min-h-screen'>
        <AiOutlineLoading className='animate-spin text-9xl text-center' />
      </div>
    );
  }
  return (
    <div className='mx-auto max-w-4xl'>
      <div className='flex justify-between items-center '>

         <h5 className='flex items-center gap-2 '>
          <span className=' font-semibold '>Tasks :</span>
          <span className='font-medium text-green-600 mt-0.5'>{data?.tasks?.length}</span>
        </h5>
        <Tabs defaultValue='All'>
          <TabsList>
            <TabsTrigger
              onClick={()=>setFilter({})}
              value='All'
            >
              All
            </TabsTrigger>
            <TabsTrigger
              onClick={() => setFilter({ priority: 'low' })}
              value='Low'
            >
              Low
            </TabsTrigger>
            <TabsTrigger
              onClick={() => setFilter({ priority: 'medium' })}
              value='Medium'
            >
              Medium
            </TabsTrigger>
            <TabsTrigger
              onClick={() => setFilter({ priority: 'high' })}
              value='High'
            >
              High
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <AddToTaskModal />
      </div>
      <div className=' flex flex-col gap-4 mt-6'>
        {data?.tasks.map((task: ITask) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default Task;
