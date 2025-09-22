"use client";
// import * as z from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import {
  CreateAndEditJobSchema,
  CreateAndEditJobType,
  JobMode,
  JobStatus,
} from "@/utils/types";
import {Form} from "./ui/form";
import {CustomFormField, CustomFormSelect} from "./FormComponents";
import {Button} from "./ui/button";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useToast} from "@/hooks/use-toast";
import {useRouter} from "next/navigation";

import {createJobAction} from "@/utils/actions";

function CreateJobForm() {
  // Form define
  const form = useForm<CreateAndEditJobType>({
    resolver: zodResolver(CreateAndEditJobSchema),
    defaultValues: {
      position: "",
      company: "",
      location: "",
      status: JobStatus.Pending,
      mode: JobMode.FullTime,
    },
  });

  // Call Query
  const queryClient = useQueryClient();
  const {toast} = useToast();
  const router = useRouter();
  const {mutate, isPending} = useMutation({
    mutationFn: (values: CreateAndEditJobType) => createJobAction(values),
    onSuccess: (data) => {
      if (!data) {
        toast({description: "There was an error"});
        return;
      }
      toast({description: "Job created successfully"});
      // clean requery cache
      queryClient.invalidateQueries({queryKey: ["jobs"]});
      queryClient.invalidateQueries({queryKey: ["stats"]});
      queryClient.invalidateQueries({queryKey: ["charts"]});
      router.push("/jobs");
    },
  });

  // Submit handler Form
  const onSubmit = (values: CreateAndEditJobType) => {
    mutate(values);
  };
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="bg-muted p-8 rounded">
        <h2 className=" capitalize text-4xl font-semibold mb-6">add job</h2>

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
            {isPending ? "loading" : "create job"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default CreateJobForm;
