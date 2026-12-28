"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { LoadError, Loading } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { formatDate } from "@/lib/format";
import { applyFieldErrors } from "@/lib/forms";
import { getProfile, updateProfile, type Profile } from "../api";
import { profileSchema, type ProfileValues } from "../schemas";

function Form({ profile }: { profile: Profile }) {
  const save = useAuthedMutation(updateProfile, ["profile"]);
  const { register, handleSubmit, reset, setError, formState: { errors, isDirty } } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { fullName: profile.fullName, phoneNumber: profile.phoneNumber ?? "" },
  });

  const submit = (values: ProfileValues) =>
    save.mutate(values, {
      onSuccess: () => {
        reset(values);
        toast.success("Profile saved");
      },
      onError: (error) => applyFieldErrors(error, ["fullName", "phoneNumber"], setError),
    });

  return (
    <form method="post" onSubmit={(event) => handleSubmit(submit)(event)} noValidate className="space-y-4">
      {/* There is no endpoint to change the email */}
      <div>
        <p className="text-sm font-medium">Email</p>
        <p className="text-muted">{profile.email}</p>
      </div>
      <TextField label="Full name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <TextField label="Phone (optional)" type="tel" autoComplete="tel" error={errors.phoneNumber?.message} {...register("phoneNumber")} />
      <Button type="submit" disabled={!isDirty || save.isPending}>{save.isPending ? "Saving..." : "Save changes"}</Button>
      <p className="text-xs text-muted">Member since {formatDate(profile.createdAt)}</p>
    </form>
  );
}

export function ProfileForm() {
  const { data, isError, refetch } = useQuery({ queryKey: ["profile"], queryFn: getProfile });

  if (data) return <Form profile={data} />;
  return isError
    ? <LoadError message="Could not load your profile." onRetry={() => refetch()} />
    : <Loading label="Loading profile" />;
}