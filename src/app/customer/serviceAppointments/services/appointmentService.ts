import axiosInstance from "@/app/lib/axios";

// Backend DTO matching CreateAppointmentRequest
interface CreateAppointmentRequest {
    customerId: number;
    vehicleId: number;
    type: "SERVICE" | "PROJECT";  // AppointmentType enum
    appointmentDate: string;  // ISO DateTime
    notes?: string;
    serviceTemplateIds?: number[];  // For SERVICE type
    projectTitle?: string;  // For PROJECT type
    projectDescription?: string;  // For PROJECT type
}

interface WorkOrderType {
    vehicleId: number,
    type: string,
    title: string,
    description: string,
    estimatedCost: number,
}

const CreateAppointment = async (customerId: number, vehicleId: number, appointmentDate: string, type: "SERVICE" | "PROJECT" = "SERVICE", notes?: string, serviceTemplateIds?: number[], projectTitle?: string, projectDescription?: string) => {
    try {
        const appointmentData: CreateAppointmentRequest = {
            customerId,
            vehicleId,
            type,
            appointmentDate,
            ...(notes && { notes }),
            ...(type === "SERVICE" && serviceTemplateIds && { serviceTemplateIds }),
            ...(type === "PROJECT" && projectTitle && { projectTitle }),
            ...(type === "PROJECT" && projectDescription && { projectDescription })
        };
        const response = await axiosInstance.post(`/appointment-service/api/v1/appointments`, appointmentData);
        return response.data;
    } catch (error: any) {
        console.error("Failed to create appointment:", error.response?.data || error.message);
        throw error;
    }
};

const CreateWorkOrder = async (workOrder:WorkOrderType) => {
    try {
         const response = await axiosInstance.post(`/appointment-service/api/v1/work-orders`, workOrder);
         return response.data;
    } catch (error: any) {
        console.error("Failed to create work order:", error.response?.data || error.message);
        throw error;
    }
};

export { CreateAppointment,CreateWorkOrder };
export type { CreateAppointmentRequest };
