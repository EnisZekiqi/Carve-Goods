'use client';

import { useState } from "react";
import {
  QueryClient,
  useQuery,
  useMutation,
  QueryClientProvider,
  useQueryClient,
} from "@tanstack/react-query";
import { API } from "../api";
import { useForm } from "react-hook-form";
import {
  UpdateNameInput,
  UpdatePasswordInput,
} from "../api/registerUser";

const Profile = () => {
  const queryClient = useQueryClient();

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ["profile"],
    queryFn: API.pending_user.getProfile,
     placeholderData: (previousData) => previousData,
  staleTime: 60000, 
  gcTime: 300000,
  });

  const {
    register: registerName,
    handleSubmit: handleNameSubmit,
    reset: resetName,
  } = useForm<UpdateNameInput>();

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
  } = useForm<UpdatePasswordInput>();

  const mutationAdd = useMutation({
    mutationFn: API.pending_user.updateName,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      resetName();
    },
  });

  const mutationPassword = useMutation({
    mutationFn: API.pending_user.updatePassword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      resetPassword();
    },
  });

  const transactions = [
  { department: 'Electronics', amount: 500 },
  { department: 'Books',       amount: 20 },
  { department: 'Electronics', amount: 100 }
];

const groupedTransactions = transactions.reduce((acc: Record<string, number>, transaction: { department: string; amount: number }) => {
  const department = transaction.department;
  if (!acc[department]) {
    acc[department] = 0;
  }
  acc[department] += transaction.amount;
  return acc;
}, {} as Record<string, number>);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <section className="flex flex-col items-start gap-4 p-4 ">
      
      <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
      <h2 className="text-lg font-semibold text-gray-700">
        Name <b className="text-white">{profile?.user.name}</b>
      </h2>
      <p className="text-gray-600">
        Email <b className="text-white">{profile?.user.email}</b>
      </p>

      <form
        className="flex flex-col gap-4 border border-white rounded-xl p-2 items-start "
        onSubmit={handleNameSubmit((data) => {
          mutationAdd.mutate({ name: data.name });
        })}
      >
        <h1>Edit Name</h1>
        <input {...registerName("name")} placeholder="Name" />
        <button disabled={mutationAdd.isPending} type="submit">
          {mutationAdd.isPending ? "Updating..." : "Update Name"}
        </button>
      </form>

      <form
        className="flex flex-col gap-4 border border-white rounded-xl p-2 items-start "
        onSubmit={handlePasswordSubmit((data) => {
          mutationPassword.mutate({
            currentPassword: data.currentPassword,
            newPassword: data.newPassword,
          });
        })}
      >
        <h1>Edit Password</h1>
        <input
          {...registerPassword("currentPassword")}
          type="password"
          placeholder="Current password"
        />
        <input
          {...registerPassword("newPassword")}
          type="password"
          placeholder="New password"
        />
        <button disabled={mutationPassword.isPending} type="submit">
          {mutationPassword.isPending ? "Updating..." : "Update Password"}
        </button>
      </form>
    </section>
  );
};

export default function Page() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Profile />
    </QueryClientProvider>
  );
}
