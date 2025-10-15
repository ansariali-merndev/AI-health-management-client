import type { SweetAlertIcon } from "sweetalert2";
import Swal from "sweetalert2";

export const handleSwal = (msg: string, icon: SweetAlertIcon) => {
  Swal.fire({
    icon: icon,
    title: msg || "An unexpected error occurred.",
    showConfirmButton: true,
    confirmButtonText: "Okay",
  });
};
