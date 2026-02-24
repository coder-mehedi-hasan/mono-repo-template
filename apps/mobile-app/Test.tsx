import { api, useQuery } from "@repo/convex/client";
import { Text, View } from "react-native";

export function Test() {
    const tasks = useQuery(api.tasks.get);

    console.log(tasks);


    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                padding: "20px"
            }}
        >
            <View>
                {tasks?.map(({ _id, text }) => <Text style={{ color: "#fff" }} key={_id}>{text}</Text>)}
            </View>
        </View>
    )
}