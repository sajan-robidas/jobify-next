"use client";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import {
  CreateAndEditJobSchema,
  CreateAndEditJobType,
  JobMode,
  JobStatus,
} from "@/utils/types";
import {Button} from "./ui/button";
import {Form} from "./ui/form";

import {CustomFormField, CustomFormSelect} from "./FormComponents";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getSingleJobAction, updateJobAction} from "@/utils/actions";

import {useRouter} from "next/navigation";
import {useToast} from "@/hooks/use-toast";

function EditJobForm({jobId}: {jobId: string}) {
  const queryClient = useQueryClient();
  const {toast} = useToast();
  const router = useRouter();

  const {data} = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => getSingleJobAction(jobId),
  });

  const {mutate, isPending} = useMutation({
    mutationFn: (values: CreateAndEditJobType) =>
      updateJobAction(jobId, values),
    onSuccess: (data) => {
      if (!data) {
        toast({
          description: "there was an error",
        });
        return;
      }
      toast({
        description: "job updated successfully",
      });
      queryClient.invalidateQueries({queryKey: ["jobs"]});
      queryClient.invalidateQueries({queryKey: ["job", jobId]});
      queryClient.invalidateQueries({queryKey: ["stats"]});
      router.push("/jobs");
    },
  });

  // // 1. Define your form.
  const form = useForm<CreateAndEditJobType>({
    resolver: zodResolver(CreateAndEditJobSchema),
    defaultValues: {
      position: data?.position || "",
      company: data?.company || "",
      location: data?.location || "",
      status: (data?.status as JobStatus) || JobStatus.Pending,
      mode: (data?.mode as JobMode) || JobMode.FullTime,
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: CreateAndEditJobType) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    mutate(values);
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-muted p-8 rounded">
        <h2 className=" capitalize text-4xl font-semibold mb-6">edit job</h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 items-start">
          {/* Position */}
          <CustomFormField name="position" control={form.control} />
          {/* Company */}
          <CustomFormField name="company" control={form.control} />
          {/* Location */}
          <CustomFormField name="location" control={form.control} />
          {/* Job Status */}
          <CustomFormSelect
            name="status"
            control={form.control}
            labelText="job status"
            items={Object.values(JobStatus)}
          />
          {/* Job Mode */}
          <CustomFormSelect
            name="mode"
            control={form.control}
            labelText="job mode"
            items={Object.values(JobMode)}
          />
          {/* Submit Button */}
          <Button
            type="submit"
            className="capitalize self-end"
            disabled={isPending}>
            {isPending ? "updating" : "edit job"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default EditJobForm;
