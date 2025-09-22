import {useMutation, useQueryClient} from "@tanstack/react-query";
import {Toaster} from "./ui/toaster";
import {DeleteJobAction} from "@/utils/actions";
import {Button} from "./ui/button";

function DeleteJobBtn({id}: {id: string}) {
  const {toast} = Toaster();
  const queryClient = useQueryClient();
  const {mutate, isPending} = useMutation({
    mutationFn: (id: string) => DeleteJobAction(id),
    onSuccess: (data) => {
      if (!data) {
        toast({
          description: "there was an error",
        });
        queryClient.invalidateQueries({queryKey: ["jobs"]});
        queryClient.invalidateQueries({queryKey: ["stats"]});
        queryClient.invalidateQueries({queryKey: ["charts"]});

        toast({description: "Job remove successfully"});
      }
    },
  });
  return (
    <Button
      size="sm"
      disabled={isPending}
      onClick={() => {
        mutate(id);
      }}>
      {isPending ? "Deleting..." : "Delete"}
    </Button>
  );
}

export default DeleteJobBtn;
