import { useEffect } from "react";


export function useOnMount(callback) {

  useEffect(callback, []);

}