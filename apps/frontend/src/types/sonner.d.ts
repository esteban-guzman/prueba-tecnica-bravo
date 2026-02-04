declare module 'sonner' {
  export function toast(msg: string): void;
  export namespace toast {
    function success(msg: string): void;
    function error(msg: string): void;
  }
  export const Toaster;

  // eslint-disable-next-line import/no-anonymous-default-export
  export default { toast, Toaster };
}
