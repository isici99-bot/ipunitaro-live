// Simple toast implementation for now
export function useToast() {
  const toast = ({ title, description, variant }: {
    title: string;
    description?: string;
    variant?: 'default' | 'destructive';
  }) => {
    console.log(`Toast: ${title}${description ? ` - ${description}` : ''}`);
    alert(`${title}${description ? `\n${description}` : ''}`);
  };

  return { toast };
}