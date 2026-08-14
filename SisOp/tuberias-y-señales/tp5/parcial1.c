#include <stdio.h>
#include <stdlib.h>
#include <signal.h>
#include <unistd.h>
#include <sys/types.h>



int main(int argc, char *argv[]) {

	if (argc < 3) {
		printf("Faltan argumentos\n");
		exit(1);
	} else if (atoi(argv[1]) <= 0) {
		printf("Tiempo invalido\n");
		exit(1);
	}
	
	pid_t hijo;
	int fd[2], tiempo = atoi(argv[1]);
	pipe(fd);
	alarm(tiempo);
	
	if ((hijo = fork()) == 0) {
		close(fd[0]);
		dup2(fd[1], 1);
		close(fd[1]);
		execvp(argv[2], &argv[2]);
		exit(1);
	} else {
		int estado;
		wait(&estado);
		
		close(fd[1]);
		if(WIFEXITED(estado)) {
			printf("OK\n");
			char buf;
			while(read(fd[0], &buf, sizeof(char)) > 0) {
				printf("%c", buf);
			}
		} else if (WIFSIGNALED(estado)) {
			printf("Se agoto el tiempo\n");
		}
		close(fd[0]);
	}
	
	return 0;
}

