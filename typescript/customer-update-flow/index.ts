export const customers: Customer[] = [
  {
    externalId: "02001",
    email: "NEW@MAIL.SE",
    active: true,
    address: {
      city: "Stockholm",
      country: "Sweden",
    },
  },
  {
    externalId: "2002",
    email: "b@test.se",
    active: false,
    address: {
      city: "Malmö",
      country: "Sweden",
    },
  },
];

export const payload: UpdatePayload = {
  externalId: "02001",
  email: " NEW@MAIL.SE ",
  city: "Gothenburg",
  country: " Sweden  ",
};

export interface Customer {
  externalId: string;
  email: string;
  active: boolean;
  address: {
    city: string;
    country: string;
  };
}

type CustomerState = {
  loading: boolean;
  customer: Customer | null;
  message: string | null;
};

export type UpdatePayload = {
  externalId: string;
  email?: string;
  city?: string;
  country?: string;
};

type UpdateResponse = {
  success: boolean;
  customer?: Customer;
  message?: string;
};

export function updateCustomer(
  customers: Customer[],
  payload: UpdatePayload,
): Customer | null {
  if (
    typeof payload.externalId !== "string" ||
    payload.externalId.trim() === ""
  ) {
    throw new Error("Customer external Id not valid");
  }

  // const id = Number(payload.externalId);

  if (Number.isNaN(Number(payload.externalId))) {
    throw new Error("Id type not a valid Number");
  }

  if (
    payload.email !== undefined &&
    (typeof payload.email !== "string" || payload.email.trim() === "")
  ) {
    throw new Error("Email value is not valid");
  }

  if (
    payload.city !== undefined &&
    (typeof payload.city !== "string" || payload.city.trim() === "")
  ) {
    throw new Error("City input value is not valid");
  }

  if (
    payload.country !== undefined &&
    (typeof payload.country !== "string" || payload.country.trim() === "")
  ) {
    throw new Error("Country input value is not valid");
  }

  const customer = customers.find(
    (item) => item.externalId === payload.externalId,
  );

  if (!customer) {
    return null;
  }

  const result: Customer = {
    ...customer,
    ...(payload.email !== undefined && {
      email: payload.email.trim().toLowerCase(),
    }),
    address: {
      ...customer.address,
      ...(payload.city !== undefined && {
        city: payload.city.trim(),
      }),
      ...(payload.country !== undefined && {
        country: payload.country.trim(),
      }),
    },
  };

  return result;
}

async function saveCustomer(
  customers: Customer[],
  payload: UpdatePayload,
): Promise<UpdateResponse> {
  try {
    const updatedCustomer = updateCustomer(customers, payload);
    if (!updatedCustomer) {
      return {
        success: false,
        message: "Customer not found",
      };
    }
    const savedCustomer = await sendCustomerToApi(updatedCustomer);
    return {
      success: true,
      customer: savedCustomer,
      message: "Customer updated",
    };
  } catch (error) {
    // console.log(error);
    throw error;
  }
}

async function sendCustomerToApi(customer: Customer): Promise<Customer> {
  try {
    if (customer.active !== true) {
      throw new Error("This customer is not active");
    }
    return customer;
  } catch (error) {
    // if (error instanceof Error) {
    //   console.log(error.message);
    // }
    throw error;
  }
}
async function run(
  customers: Customer[],
  payload: UpdatePayload,
): Promise<CustomerState> {
  let loadingRender: CustomerState = {
    loading: true,
    customer: null,
    message: null,
  };
  //simulating state
  console.log("Process is initialized");

  try {
    const resultCustomer = await saveCustomer(customers, payload);

    if (resultCustomer.success) {
      loadingRender = {
        ...loadingRender,
        customer: resultCustomer.customer ?? null,
        message: resultCustomer.message ?? null,
      };
    } else {
      loadingRender = {
        ...loadingRender,
        message: resultCustomer.message ?? null,
      };
    }
  } catch (error) {
    if (error instanceof Error) {
      loadingRender = {
        ...loadingRender,
        message: error.message ?? null,
      };
    } else {
      loadingRender = {
        ...loadingRender,
        message: "Client could not be saved",
      };
    }
    console.log("Execution stopped");
  } finally {
    loadingRender = { ...loadingRender, loading: false };
    console.log("Process has finalised");
  }

  console.log(loadingRender);
  return loadingRender;
}

run(customers, payload);
