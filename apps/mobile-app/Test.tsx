import { useState } from "react";
import { api, useMutation, useQuery } from "@repo/convex/client";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export function Test() {
    const [text, setText] = useState("");
    const tasks = useQuery(api.tasks.get);

    const createTask = useMutation(api.tasks.create);
    const toggleTask = useMutation(api.tasks.toggle);
    const removeTask = useMutation(api.tasks.remove);

    async function onAddTask() {
        const value = text.trim();
        if (!value) return;
        await createTask({ text: value });
        setText("");
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tasks</Text>

            <View style={styles.inputRow}>
                <TextInput
                    value={text}
                    onChangeText={setText}
                    placeholder="Add a task"
                    style={styles.input}
                />
                <Pressable onPress={onAddTask} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Add</Text>
                </Pressable>
            </View>

            <View style={styles.list}>
                {tasks?.map((task) => (
                    <View key={task._id} style={styles.row}>
                        <Pressable onPress={() => toggleTask({ id: task._id })}>
                            <Text style={[styles.taskText, task.isCompleted && styles.completed]}>
                                {task.text}
                            </Text>
                        </Pressable>
                        <Pressable onPress={() => removeTask({ id: task._id })}>
                            <Text style={styles.deleteText}>Delete</Text>
                        </Pressable>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        padding: 16,
        // gap: 12,
        // backgroundColor: "#fff",
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
        color: "#111",
    },
    inputRow: {
        flexDirection: "row",
        gap: 8,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    primaryButton: {
        borderWidth: 1,
        borderColor: "#111",
        borderRadius: 8,
        paddingHorizontal: 12,
        justifyContent: "center",
    },
    primaryButtonText: {
        color: "#111",
        fontWeight: "600",
    },
    list: {
        gap: 8,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#eee",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    taskText: {
        color: "#111",
    },
    completed: {
        textDecorationLine: "line-through",
        opacity: 0.6,
    },
    deleteText: {
        color: "#b00020",
        fontWeight: "600",
    },
});