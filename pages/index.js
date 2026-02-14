import Customer from "@/models/Customer";
import HomePage from "@/components/template/HomePage";
import conectDB from "@/utils/conectDB";


function Index({ customers }) {
  return <HomePage customers={customers} />;
}

export default Index;

export async function getServerSideProps() {
  try {
    await conectDB();
    const customers = await Customer.find();
    return {
      props: {
        customers: JSON.parse(JSON.stringify(customers)),
      },
    };
  } catch (err) {
    return {
      notFound: true,
    };
  }
}
