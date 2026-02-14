import Customer from "@/models/Customer";
import conectDB from "@/utils/conectDB";

async function handller(req, res) {
  try {
    await conectDB();
    console.log("conectDB");
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Failed", message: "Error In Conection Database" });
  }

  if (req.method === "DELETE") {
    const id = req.query.customerId;
    try {
      await Customer.deleteOne({ _id: id });
      res
        .status(201)
        .json({ status: "success", message: "delete item is success" });
    } catch (error) {
      return res
        .status(500)
        .json({ status: "Failed", message: "Error In Delete Item" });
    }
  }
}

export default handller;
