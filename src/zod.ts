import z from "zod";

const schema = z.object({
    name: z.string().trim(),
    price: z.number().int().positive()
})

const successData = {
    name: "Apple",
    price: 12
}

const failedData = {
    name: "Milk",
    price: "123"
}

const validation = schema.safeParse(failedData)

console.log(validation.error?.issues)