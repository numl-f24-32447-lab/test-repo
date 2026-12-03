import { EntitySchema } from "typeorm";

const Result = new EntitySchema({
    name: "Result",
    tableName: "result",

    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true
        },
        name: {
            type: "varchar"
        },
        email: {
            type: "varchar",
            unique: true
        },

    subject:{
type:"varchar"
    },
grade:{
    type:"varchar",
    nullable:true
}
        
    }
});

export default Result;