import * as signalR from "@microsoft/signalr"; 

const hubConnection = new signalR.HubConnectionBuilder() 

                                 .withUrl("https://localhost:7295/chatHub", {
                                  skipNegotiation: true,
                                  transport: signalR.HttpTransportType.WebSockets
                                  })

                                 .withAutomaticReconnect() 

                                 //.configureLogging(signalR.LogLevel.Information) 
                                 //.configureLogging(signalR.LogLevel.Debug)

                                 .build(); 

const startConnection = async () => {

     try { 

        await hubConnection.start(); 

        console.log("SignalR Connected."); 

    } 
    catch (err) {

      console.log("test" , hubConnection.state)

      if(hubConnection.state === "Disconnected")
        
        setTimeout(startConnection, 50000); // Retry after 50 seconds 

      console.error("SignalR Connection Error: ", err); 

    } 

}; 

hubConnection.onclose(startConnection); // Auto-reconnect on close 

export { hubConnection, startConnection }
