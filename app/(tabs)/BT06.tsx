import { Trash } from 'lucide-react-native';
import React from 'react'
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type Job = {
  id: number,
  name: string,
}

export default function BT06() {
  const [jobs, setJobs] = React.useState<Job[]>([]);
  const [newJob, setNewJob] = React.useState('');

  const addJob = () => {
    if (newJob.trim().length === 0) return;
    const job: Job = { id: Date.now(), name: newJob };
    setJobs([...jobs, job]);
    setNewJob('');
  };
    const deleteJob = (id: number) => {
        setJobs(jobs.filter(job => job.id !== id));
    };


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>TODO LIST</Text>

      <View style={styles.row}>
        <TextInput 
          style={styles.input} 
          placeholder="Enter new job..." 
          value={newJob}
          onChangeText={setNewJob}
        />
        <TouchableOpacity style={styles.button} onPress={addJob}>
          <Text style={styles.buttonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <View>
        {jobs.map((job) => (
          <View key={job.id} style={styles.jobItem}>
                <Text>{job.name}</Text>
                <TouchableOpacity onPress={() => deleteJob(job.id)}>
                    <Trash />
                </TouchableOpacity>
          </View>
        ))}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, padding: 20
    },
    title: {
        fontSize: 22, fontWeight: '700', marginBottom: 20
    },
    row: {
        flexDirection: 'row', alignItems: 'center'
    },
    input: {
        flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, height: 40
    },
    button: {
        marginLeft: 10, backgroundColor: '#2196F3', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 6
    },
    buttonText: {
        color: '#fff', fontWeight: '600'
    },
    jobItem: {
        paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee', display: 'flex', flexDirection: 'row', justifyContent: 'space-between'
    }
});
