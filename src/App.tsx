import { LogicEditor } from '@views/logicEditor';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <>
      <LogicEditor />
      <Toaster richColors position="bottom-right" />
    </>
  );
}
