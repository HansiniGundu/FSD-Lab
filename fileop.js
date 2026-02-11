const fs = require('fs');

fs.writeFile("data.txt","Hello Node.js System",(err) =>{
    if(err){
        console.log("Error reading file");
        return;
    }
    console.log("File written successfully");

    fs.readFile("data.txt","utf8",(err,data) =>{
        if(err){
            console.log("Error writing file");
            return;
        }
        console.log("\nfile content after write:");
        console.log(data);

        fs.appendFile("data.txt","\nThis is appended file",(err) =>{
            if(err){
                console.log("Error appending file");
                return;
            }
            console.log("\nData Appended Successfully");

            fs.readFile("data.txt","utf8",(err,newData) =>{
                if(err){
                    console.log("Error reading file");
                    return;
                }
                console.log("\nFile content after append :");
                console.log(newData);

                fs.rename("data.txt","new.txt",(err) =>{
                    if(err){
                        console.log("Error renaming file");
                        return;
                    }
                    console.log("\nfile renamed successfully");
                    console.log("new file : new.txt");

                    fs.unlink("new.txt",(err) => {
                        if(err){
                            console.log("Error deleting file");
                            return;
                        }
                        console.log("File deleted successfully");
                    });
                });
            });
        });
    });
});

                

            


    
