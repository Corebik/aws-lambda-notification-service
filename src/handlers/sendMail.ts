import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { SQSEvent } from "aws-lambda";

const sesClient = new SESClient({ region: "us-east-1" }); 

export const sendMail = async (event: SQSEvent) => {
  const record = event.Records[0];
  console.log("Received processing:", record);

  const email = JSON.parse(record.body);
  const { body, subject, recipient } = email;

  const params = {
      Source: "lozano@corebik.com",
      Destination: {
        ToAddresses: [recipient],
      },
      Message: {
        Subject: { Data: subject },
        Body: {
          Text: { Data: body },
        },
      },
  };

  try {
      const command = new SendEmailCommand(params);
      const result = await sesClient.send(command);
      return { statusCode: 200, body: "Correo enviado: " + JSON.stringify(result) };
  } catch (error) {
      console.error(error);
      return { statusCode: 500, body: "Error al enviar: " + error };
  }
};

export const handler = sendMail;