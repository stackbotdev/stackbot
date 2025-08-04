import {
  Box,
  Button,
  FormField,
  Input,
  Modal,
  SpaceBetween,
  Textarea,
} from "@cloudscape-design/components";
import { useMutation } from "@tanstack/react-query";
import { useId } from "react";
import { Controller, useForm } from "react-hook-form";
import { trpc } from "../../client";

interface FormData {
  address: string;
  sshKey: string;
}

interface RepositoryConnectModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RepositoryConnectModal({
  open,
  onClose,
}: RepositoryConnectModalProps) {
  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      address: "",
      sshKey: "",
    },
  });

  const { mutateAsync } = useMutation(trpc.repository.create.mutationOptions());

  const formId = useId();

  async function onSubmit(data: FormData) {
    await mutateAsync(data);
    onClose();
  }

  return (
    <Modal
      visible={open}
      onDismiss={onClose}
      footer={
        <Box float="right">
          <SpaceBetween direction="horizontal" size="xs">
            <Button variant="link" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" form={formId}>
              Connect
            </Button>
          </SpaceBetween>
        </Box>
      }
      header="Connect new git repository"
    >
      <form id={formId} onSubmit={handleSubmit(onSubmit)}>
        <SpaceBetween size="l">
          <FormField
            description="You repository SSH address."
            label="Repository"
          >
            <Controller
              control={control}
              name="address"
              render={({ field: { value, onChange, onBlur } }) => (
                <Input
                  value={value}
                  onChange={({ detail }) => onChange(detail.value)}
                  onBlur={onBlur}
                  placeholder="git@github.com:org/repo.git"
                />
              )}
            />
          </FormField>

          <FormField description="Your repository SSH key." label="SSH Key">
            <Controller
              control={control}
              name="sshKey"
              render={({ field: { value, onChange, onBlur } }) => (
                <Textarea
                  rows={5}
                  value={value}
                  onChange={({ detail }) => onChange(detail.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormField>
        </SpaceBetween>
      </form>
    </Modal>
  );
}
