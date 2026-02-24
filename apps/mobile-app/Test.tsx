import { api, useQuery } from "@repo/convex/client";
import { Text, View } from "react-native";

export function Test() {
    const tasks = useQuery(api.tasks.get);

    console.log(tasks);


    return (
        <View
            style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <View>
                {
                    tasks?.map((t, i) => {
                        return (
                            <Text style={{ color: "#000" }} key={i}>test</Text>
                        )
                    })
                }
                {/* {tasks?.map(({ _id, text }) => <Text style={{ color: "#000" }} key={_id}>{text}</Text>)} */}
            </View>
        </View>
    )
}