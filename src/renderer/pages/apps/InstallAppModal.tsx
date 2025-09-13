import { Button, Header, Modal } from "@cloudscape-design/components";
import Box from "@cloudscape-design/components/box";

interface App {
  id: string;
  name: string;
  description: string;
}

export default function InstallAppModal() {
  return (
    <Modal
      visible={true}
      header={<Header variant="h1">Install Percona Everest</Header>}
      footer={
        <Box textAlign="right">
          <Button variant="primary">Install</Button>
        </Box>
      }
    >
      <Box>The installtion process can take a while.</Box>
      <Box>The installtion process can take a while.</Box>
    </Modal>
  );
}
