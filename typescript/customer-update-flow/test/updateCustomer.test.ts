import { updateCustomer, Customer, UpdatePayload } from "../index";
// green test
test("Update customer when externalId matches exactly", () => {
  const customerToHandle: Customer[] = [
    {
      externalId: "2001",
      email: "old@email.se",
      active: true,
      address: {
        city: "Stockholm",
        country: "Chile",
      },
    },
  ];
  const payloadToHandle: UpdatePayload = {
    externalId: "2001",
    country: "Sweden",
  };
  const result = updateCustomer(customerToHandle, payloadToHandle);

  expect(result?.address.country).toBe("Sweden");
});

// red-test

test("does not match customer when externalId differs", () => {
  const customerToHandle: Customer[] = [
    {
      externalId: "2001",
      email: "old@mail.se",
      active: true,
      address: {
        city: "Stockholm",
        country: "Chile",
      },
    },
  ];

  const payloadToHandle: UpdatePayload = {
    externalId: "02001",
    country: "Sweden",
  };

  const result = updateCustomer(customerToHandle, payloadToHandle);

  expect(result).toBeNull();
});
