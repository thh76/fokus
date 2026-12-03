import { Pressable, StyleSheet, Text, View } from "react-native";
import { FokusButton } from "../../../components/FokusButton";
import { IconPlus, IconSave, IconTrash } from "../../../components/Icons";

export default function AddTask() {
  return (
    <View
      style={styles.container}
    >
      <View style={styles.wrapper}>
        <Text style={styles.title}>
          Adicionar tarefa:
        </Text>
        <View style={styles.inner}>
          <Text style={styles.textInner}>
            Em que você está{'\n'}
            trabalhando?
          </Text>
          <View style={styles.box}>
            <Text>
              Caixa de Texto
            </Text>
          </View>
          <View style={styles.innerButtons}>
            <Pressable style={styles.button}>
              <IconTrash />
              <Text style={styles.textButton}>Deletar</Text>
            </Pressable>
            <Pressable style={styles.button}>
              <IconSave />
              <Text style={styles.textButton}>Salvar</Text>
            </Pressable>
          </View>
        </View>
        <FokusButton
          icon={<IconPlus outline />}
          title={'Adicionar nova tarefa'}
          outline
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
    alignItems: 'center',
    backgroundColor: '#021123',
  },
  wrapper: {
    flex: 1,
    width: '90%',
    gap: 32,
  },
  title: {
    color: '#FFF',
    fontSize: 26,
    textAlign: 'center',
  },
  inner: {
    flex: 1,
    backgroundColor: '#98A0A8',
    borderRadius: 8,
    alignItems: 'center',
    gap: 24,
    padding: 17,
  },
  textInner: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#021123',
    width: '100%',

  },
  box: {
    flex: 1,
    backgroundColor: '#FFF',
    height: 120,
    width: '100%',
    borderRadius: 8,
  },
  innerButtons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    gap: 24,
  },
  button: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  textButton: {
    fontSize: 12.5,
    fontWeight: "bold",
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