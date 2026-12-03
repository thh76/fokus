import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { FokusButton } from "../../../components/FokusButton";
import { IconPlus } from "../../../components/Icons";
import TaskItem from "../../../components/TaskItem";


export default function Tasks() {

  const router = useRouter();

  return (<View
    style={styles.container}
  >
    <View style={styles.wrapper}>
      <Text style={styles.text}>
        Lista de tarefas:
      </Text>
      <View style={styles.containerList}>
        <TaskItem
          completed={true}
          text={'Tarefa de casa'}
        />
        <TaskItem
          completed={false}
          text={'Estudar React Native'}
        />
      </View>
      <FokusButton
        title='Adicionar nova tarefa'
        icon={<IconPlus outline />}
        outline
        onPress={() => router.navigate('/add-task')}
      />
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Projeto fictício e sem fins comerciais.
        </Text>
        <Text style={styles.footerText}>
          Desenvolvido por Alura.
        </Text>
      </View>
    </View>
  </View>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#021123",
    alignItems: 'center',

  },
  wrapper: {
    flex: 1,
    gap: 40,
    width: '90%',
  },
  containerList: {
    gap: 8,
  },
  text: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 26,
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 38,
  },
  footerText: {
    fontSize: 12.5,
    color: '#98A0AB',
    textAlign: 'center',
  }
})