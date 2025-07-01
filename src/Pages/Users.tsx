import { AddUserModal } from '@/Components/AddUserModal';
import UserCard from '@/Components/UserCard';
import { useGetAllUsersQuery } from '@/redux/features/baseApi/baseApi';
import type { IUser } from '@/redux/type';
import { AiOutlineLoading } from 'react-icons/ai';

const Users = () => {
  const { data, isLoading } = useGetAllUsersQuery(undefined);
  if (isLoading) {
    return (
      <div className='flex justify-center items-center min-h-screen'>
        <AiOutlineLoading className='animate-spin text-9xl text-center' />
      </div>
    );
  }
  console.log(data);
  return (
    <div className='mx-auto max-w-4xl'>
      <div className='flex justify-between items-center '>
        <h5 className='flex items-center gap-2 '>
          <span className=' font-semibold '>User :</span>
          <span className='font-medium text-green-600 mt-0.5'>{data.length}</span>
        </h5>
        <AddUserModal />
      </div>
      <div className=' flex flex-col gap-4 mt-6'>
        {data.map((user: IUser) => (
          <UserCard key={user._id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Users;
