import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../../firebaseConfig";

export const registerServices = async (form) => {
  try {
    const user = auth.currentUser;
    if (!user) {
      return { success: false, message: "Usuario no autenticado" };
    }

    await addDoc(collection(db, "services"), {
      user_id: user.uid,
      imageUrl: form.imageUrl || "",
      name: form.name,
      subcategory: form.subcategory,
      description: form.description,
      schedule: form.schedule,
      type: form.type,
      price: form.price,
      available: true,
      created_at: new Date(),
    });

    return { success: true };
  } catch (error) {
    console.log("Error registrando un servicio: ", error);
    return { success: false, message: error.message };
  }
};
